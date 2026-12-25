---
type: property
interface: IFillSurfaceFeatureData
member: ResolutionControl
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IFillSurfaceFeatureData.ResolutionControl

Gets and sets the quality of the resolution of the fill-surface feature.

## Signature

```csharp
System.Int32 ResolutionControl {get; set;}
```

## Return Value

Valid values: 1, 2, and 3 (see Remarks)

## Remarks

Adjusting the quality of the resolution is only available for patches that are not optimized. See IFillSurfaceFeatureData::OptimizeSurface for details.

Specifying a higher value:
- Increases the number of patches defining the surface
- Improves the quality of the surface profile
- Increases processing time
- Increases the size of the file

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Insert Fill-surface Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_CSharp.htm)
- [Insert Fill-surface Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_VBNET.htm)
- [Insert Fill-surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_VB.htm)
