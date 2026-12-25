---
type: property
interface: IConvertSolidFeatureData
member: SheetThickness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features]
readonly: false
---

# IConvertSolidFeatureData.SheetThickness

Gets or sets the sheet thickness of this convert solid feature.

## Signature

```csharp
System.Double SheetThickness {get; set;}
```

## Return Value

Sheet thickness

## Remarks

The setter of this property is valid only if IConvertSolidFeatureData::OverrideDefaultSheetMetalParameters is true.

## Availability

SOLIDWORKS 2025 SP2 and later

## Examples

- [IConvertSolidFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IConvertSolidFeatureData.html)
