---
type: method
interface: IDimXpertExtrudeFeature
member: IGetSubFeatures
returns: DimXpertFeature
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertExtrudeFeature.IGetSubFeatures

Gets all of the sub-features of this DimXpert extrude.

## Signature

```csharp
DimXpertFeature IGetSubFeatures(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of sub-features of this DimXpert extrude feature

## Return Value

- in-process, unmanaged C++: Pointer to an array of IDimXpertFeatures
- VBA, VB.NET, C#, and C++/CLI: Not supported

## Remarks

This method returns all sub-features of this extrude feature. All of the sub-features returned by this method do not appear on the DimXpertManager tab of the Management Panel. Functional geometry sub-features such as planes and cylinders that represent each individual face of a part are for internal use only. These sub-features do not appear in the DimXpertManager tree. However, manufacturing sub-features that are significant for downstream machining and inspection do appear in the DimXpertManager tree.

See In-process Methods for details about this type of method.

Before calling this method, call IDimXpertExtrudeFeature::GetSubFeatureCount to get the value for the Count parameter.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Extrude Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Extrude_Feature_Example_VB.htm)
- [Get DimXpert Extrude Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Extrude_Feature_Example_VBNET.htm)
