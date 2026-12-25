---
type: property
interface: IRibFeatureData2
member: IsTwoSided
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IRibFeatureData2.IsTwoSided

Gets or sets whether the rib is created on two sides of the midplane or in a single direction (see IRibFeatureData2::ReverseThicknessDir).

## Signature

```csharp
System.Boolean IsTwoSided {get; set;}
```

## Return Value

True if the rib is extruded either side of the midplane, false if it is single-sided

## Remarks

Changing the value of this property does not affect geometry until IFeature::ModifyDefinition or IFeature::IModifyDefinition2 is called.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IRibFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRibFeatureData2.html)
