---
type: method
interface: IBody2
member: GetOriginalPatternedBody
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2011 SP1
categories: [documents, geometry]
---

# IBody2.GetOriginalPatternedBody

Gets the original body from this patterned body. Also gets the transformation of this body with respect to the original body.

## Signature

```csharp
Body2 GetOriginalPatternedBody(out MathTransform Xform)
```

## Parameters

- `Xform` (MathTransform): IMathTransform

## Return Value

IBody2

## Availability

SOLIDWORKS 2011 SP01, Revision Number 19.1

## Examples

- [Get Original Body from Pattern Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Original_Body_from_Pattern_Body_Example_VB.htm)
- [Get Original Body from Pattern Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Original_Body_from_Pattern_Body_Example_VBNET.htm)
- [Get Original Body from Pattern Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Original_Body_from_Pattern_Body_Example_CSharp.htm)
