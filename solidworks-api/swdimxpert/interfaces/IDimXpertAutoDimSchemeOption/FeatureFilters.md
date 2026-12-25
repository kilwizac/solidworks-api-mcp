---
type: property
interface: IDimXpertAutoDimSchemeOption
member: FeatureFilters
returns: System.Int32
docset: swdimxpert
deprecated: false
since_version: 2011 SP0
categories: [features]
readonly: false
---

# IDimXpertAutoDimSchemeOption.FeatureFilters

Gets and sets a feature filter bitmask for the Auto Dimension Scheme.

## Signature

```csharp
System.Int32 FeatureFilters {get; set;}
```

## Return Value

Bitmask of values as defined in swDimXpertFeatureFilters_e; default is all features or 8191

## Remarks

This API is in force only when IDimXpertAutoDimSchemeOption::ScopeAllFeature is set to true.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Auto Dimension Scheme Example (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Auto_Dimension_Scheme_Example_CSharp.htm)
- [Auto Dimension Scheme Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Auto_Dimension_Scheme_Example_VBNET.htm)
- [Auto Dimension Scheme Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Auto_Dimension_Scheme_Example_VB.htm)
