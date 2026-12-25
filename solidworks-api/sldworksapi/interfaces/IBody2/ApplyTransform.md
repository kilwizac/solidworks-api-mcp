---
type: method
interface: IBody2
member: ApplyTransform
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [documents, geometry]
---

# IBody2.ApplyTransform

Applies a transform to this body.

## Signature

```csharp
System.Boolean ApplyTransform(MathTransform Xform)
```

## Parameters

- `Xform` (MathTransform): Transform to apply

## Return Value

True if the transform is successfully applied, false if not

## Remarks

By design, a temporary body is added to the part and displayed in the assembly. The origin of the temporary body is relative to the part instead of the assembly. As a work-around, insert an interim part in the assembly with the origin aligned with the assembly and add the temporary body to the interim part.

## Availability

SOLIDWORKS 2001Plus SP2, Revision Number 10.2

## Examples

- [Check Interference (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Check_Interference_using_Modeler_CheckInterference_Example_VB.htm)
- [Combine Assembly Components into Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Combine_Assembly_Components_into_Part_Example_VB.htm)
- [Cut Body in Half using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)
