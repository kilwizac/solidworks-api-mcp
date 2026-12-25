---
type: property
interface: IRibFeatureData2
member: ReverseThicknessDir
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IRibFeatureData2.ReverseThicknessDir

Gets or sets whether the extrusion is on the reverse side of this single-sided rib.

## Signature

```csharp
System.Boolean ReverseThicknessDir {get; set;}
```

## Return Value

True if this single-sided rib is extruded on the reverse side, false if not

## Remarks

This property is valid only when IRibFeatureData2::IsTwoSided is set to false.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IRibFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRibFeatureData2.html)
