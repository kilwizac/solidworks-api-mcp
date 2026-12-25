---
type: property
interface: IBomFeature
member: DissolvePartLevelRows
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2024 SP0
categories: [drawings, features, parts]
readonly: false
---

# IBomFeature.DissolvePartLevelRows

Gets or sets whether to dissolve weldment part level rows.

## Signature

```csharp
System.Boolean DissolvePartLevelRows {get; set;}
```

## Return Value

True to dissolve component rows, false to not

## Remarks

This getter of this property is valid only when IBomFeature::DetailedCutList is set to true.

The setter of this property is valid only for:
- BOM tables of type swBomType_e.swBomType_Indented (call IBomFeature::TableType to get the BOM table type)

- and -

- when IBomFeature::DetailedCutList is set to true.

## Availability

SOLIDWORKS 2024 FCS, Revision Number 32
