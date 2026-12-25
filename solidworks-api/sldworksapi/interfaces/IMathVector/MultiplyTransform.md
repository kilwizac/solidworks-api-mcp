---
type: method
interface: IMathVector
member: MultiplyTransform
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathVector.MultiplyTransform

Multiplies this math vector by the specified math transform.

## Signature

```csharp
System.Object MultiplyTransform(System.Object TransformObjIn)
```

## Parameters

- `TransformObjIn` (System.Object): Math transform by which to multiply the math vector

## Return Value

Newly created math vector or NULL if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Get Angle Between Plane and Line (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Angle_Between_Plane_and_Line_Example_VB.htm)

## See Also

- `IMathVector.IMultiplyTransform`
