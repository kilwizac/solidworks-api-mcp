---
type: property
interface: IFillSurfaceFeatureData
member: OptimizeSurface
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IFillSurfaceFeatureData.OptimizeSurface

Gets or sets whether or not to optimize the patch.

## Signature

```csharp
System.Boolean OptimizeSurface {get; set;}
```

## Return Value

True for optimized patch, false for non-optimized patch

## Remarks

You can only adjust the quality of the resolution of a patch when the patch is not optimized. See IFillSurfaceFeatureData::ResolutionControl for details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Insert Fill-surface Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_CSharp.htm)
- [Insert Fill-surface Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_VBNET.htm)
- [Insert Fill-surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_VB.htm)
