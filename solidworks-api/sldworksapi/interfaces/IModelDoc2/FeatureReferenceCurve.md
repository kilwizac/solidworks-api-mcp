---
type: method
interface: IModelDoc2
member: FeatureReferenceCurve
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
---

# IModelDoc2.FeatureReferenceCurve

Creates a reference curve feature from an array of curves.

## Signature

```csharp
System.Object FeatureReferenceCurve(System.Int32 NumOfCurves, System.Object BaseCurves, System.Boolean Merge, System.String FromFileName, out System.Int32 ErrorCode)
```

## Parameters

- `NumOfCurves` (System.Int32): Number of curves from which to create the object
- `BaseCurves` (System.Object): Array of curves
- `Merge` (System.Boolean): True creates a single reference curve feature, false creates a reference curve feature for each curve in the array
- `FromFileName` (System.String): Not used
- `ErrorCode` (System.Int32): Error code as defined in swFeatureError_e

## Return Value

Reference curve

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Reference Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Reference_Curve_Example_CSharp.htm)
- [Create Reference Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Reference_Curve_Example_VBNET.htm)
- [Create Reference Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Reference_Curve_Example_VB.htm)

## See Also

- `IModelDoc2.IFeatureReferenceCurve`
