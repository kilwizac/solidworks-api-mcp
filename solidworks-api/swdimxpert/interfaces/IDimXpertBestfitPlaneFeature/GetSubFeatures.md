---
type: method
interface: IDimXpertBestfitPlaneFeature
member: GetSubFeatures
returns: System.Object
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertBestfitPlaneFeature.GetSubFeatures

Gets all of the sub-features of this DimXpert best fit plane.

## Signature

```csharp
System.Object GetSubFeatures()
```

## Return Value

Array of IDimXpertFeatures

## Remarks

This method returns all sub-features of this best fit plane feature. All of the sub-features returned by this method do not appear on the DimXpertManager tab of the Management Panel. Functional geometry sub-features such as planes and cylinders that represent each individual face of a part are for internal use only. These sub-features do not appear in the DimXpertManager tree. However, manufacturing sub-features that are significant for downstream machining and inspection do appear in the DimXpertManager tree.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Width And Best Fit Plane Features Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Width_And_BestFitPlane_Features_Example_VB.htm)
- [Get DimXpert Width And Best Fit Plane Features Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Width_And_BestFitPlane_Features_Example_VBNET.htm)
