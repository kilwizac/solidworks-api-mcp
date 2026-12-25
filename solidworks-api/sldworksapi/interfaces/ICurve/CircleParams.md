---
type: property
interface: ICurve
member: CircleParams
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
readonly: true
---

# ICurve.CircleParams

Gets the parameters of a curve that is a circle.

## Signature

```csharp
System.Object CircleParams {get;}
```

## Return Value

Array of doubles (see Remarks)

## Remarks

To determine if a circular edge is a complete circle or an arc, use IEdge::GetCurveParams2.

The return value is the following array of 7 double values:

[ center.x, center.y, center.z, axis.x, axis.y, axis.z, radius ]

Center and radius values are in meters.

## Examples

- [Get Entities Attached to Cosmetic Thread (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Entities_Attached_To_Cosmetic_Thread_Example_VB.htm)

## See Also

- `ICurve.IsCircle`
- `ICurve.ICircleParams`
- `ICurve.Identity`
