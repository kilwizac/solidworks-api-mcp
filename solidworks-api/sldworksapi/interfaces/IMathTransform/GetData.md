---
type: method
interface: IMathTransform
member: GetData
returns: void
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# IMathTransform.GetData

Obsolete. See IMathTransform::GetData2.

## Signature

```csharp
void GetData(ref System.Object XAxisObjOut, ref System.Object YAxisObjOut, ref System.Object ZAxisObjOut, ref System.Object TransformObjOut, ref System.Double ScaleOut)
```

The help page gives `ScaleOut`, `TransformObjOut`, `XAxisObjOut`, `YAxisObjOut` and `ZAxisObjOut` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `XAxisObjOut` (System.Object)
- `YAxisObjOut` (System.Object)
- `ZAxisObjOut` (System.Object)
- `TransformObjOut` (System.Object)
- `ScaleOut` (System.Double)
