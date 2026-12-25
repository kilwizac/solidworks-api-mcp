---
type: method
interface: IMathTransform
member: IGetData
returns: void
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# IMathTransform.IGetData

Obsolete. See IMathTransform::IGetData2.

## Signature

```csharp
void IGetData(ref MathVector XAxisObjOut, ref MathVector YAxisObjOut, ref MathVector ZAxisObjOut, ref MathVector TransformObjOut, ref System.Double ScaleOut)
```

The help page gives `ScaleOut`, `TransformObjOut`, `XAxisObjOut`, `YAxisObjOut` and `ZAxisObjOut` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `XAxisObjOut` (MathVector)
- `YAxisObjOut` (MathVector)
- `ZAxisObjOut` (MathVector)
- `TransformObjOut` (MathVector)
- `ScaleOut` (System.Double)
