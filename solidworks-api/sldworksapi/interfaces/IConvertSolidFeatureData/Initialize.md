---
type: method
interface: IConvertSolidFeatureData
member: Initialize
returns: void
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [features]
---

# IConvertSolidFeatureData.Initialize

Initializes this convert solid feature to have the specified properties.

## Signature

```csharp
void Initialize(System.Boolean UseMaterialSheetMetalParameters, System.Boolean UseGaugeTableParameters, System.Object CustomBendAllowance)
```

## Parameters

- `UseMaterialSheetMetalParameters` (System.Boolean): True to use sheet metal parameters attached to the selected material, false to not (see Remarks)
- `UseGaugeTableParameters` (System.Boolean): True to use a gauge table values (material thickness, bend radius, and bend calculation method) as the basis of this feature, false to not
- `CustomBendAllowance` (System.Object): ICustomBendAllowance

## Remarks

UseMaterialSheetMetalParameters is valid only if a material is applied to the solid.

## Availability

SOLIDWORKS 2025 SP2 and later

## Examples

- [IConvertSolidFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IConvertSolidFeatureData.html)
