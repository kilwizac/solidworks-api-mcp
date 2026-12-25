---
type: method
interface: IMathTransform
member: Multiply
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathTransform.Multiply

Multiplies two matrices together.

## Signature

```csharp
System.Object Multiply(System.Object TransformObjIn)
```

## Parameters

- `TransformObjIn` (System.Object): Math transform by which to multiply the calling math transform

## Return Value

Newly created math transform object or null or Nothing if the operation fails

## Remarks

The resulting transform is the result of transforming the math transform with respect to the transformObjIn coordinate frame.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Set Components and Transforms for Interference Detection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Components_and_Transforms_for_Interference_Detection_Example_CSharp.htm)
- [Set Components and Transforms for Interference Detection (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Components_and_Transforms_for_Interference_Detection_Example_VBNET.htm)
- [Set Components and Transforms for Interference Detection (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Components_and_Transforms_for_Interference_Detection_Example_VB.htm)

## See Also

- `IMathTransform.IMultiply`
