use wasm_bindgen::prelude::*;
use bumpalo::Bump;
use exp_rs::{Expression};
use exp_rs::context::EvalContext;
use std::rc::Rc;

#[wasm_bindgen]
pub struct InputFunction {
    arena: Bump,
    builder: Expression<'static>,
    ctx: Rc<EvalContext>,
}

#[wasm_bindgen]
impl InputFunction {
    #[wasm_bindgen(constructor)]
    pub fn new(expression_string: &str, expression_variable: &str) -> Result<InputFunction, JsValue> {
        let arena = Bump::new();
        let arena_ref: &'static Bump = Box::leak(Box::new(arena));
        let mut builder = Expression::new(arena_ref);
        builder
            .add_parameter(expression_variable, 0.0)
            .map_err(|e| JsValue::from_str(&format!("expression_variable error in new(): {:?}", e)))?;
        builder
            .add_expression(expression_string)
            .map_err(|e| JsValue::from_str(&format!("expression_string error in new(): {:?}", e)))?;
        let ctx = Rc::new(EvalContext::new());
        Ok(InputFunction {
            arena: Bump::new(),
            builder,
            ctx,
        })
    }

    pub fn eval(&mut self, x: f64, expression_variable: &str) -> Result<f64, JsValue> {
        self.builder
            .set(expression_variable, x)
            .map_err(|e| JsValue::from_str(&format!("expression_variable error in eval(): {:?}", e)))?;
        self.builder
            .eval(&self.ctx)
            .map_err(|e| JsValue::from_str(&format!("evaluation error in eval(): {:?}", e)))?;
        let y = self.builder
            .get_result(0)
            .ok_or("get_result(0) returned None")
            .map_err(|e| JsValue::from_str(&format!("unknown error in eval(): {:?}", e)))?;
        Ok(y)
    }
}
