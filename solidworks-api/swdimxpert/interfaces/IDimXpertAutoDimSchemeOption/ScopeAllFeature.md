---
type: property
interface: IDimXpertAutoDimSchemeOption
member: ScopeAllFeature
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2011 SP0
categories: [features]
readonly: false
---

# IDimXpertAutoDimSchemeOption.ScopeAllFeature

Gets and sets whether to dimension all features.

## Signature

```csharp
System.Boolean ScopeAllFeature {get; set;}
```

## Return Value

True to dimension all features (default), false to dimension only selected features

## Remarks

If this API is set to false, then you can only dimension manually selected features whose selection marks are greater than 50.

If this API is set to true, then IDimXpertAutoDimSchemeOption::FeatureFilters is in force.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Auto Dimension Scheme Example (C#)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Auto_Dimension_Scheme_Example_CSharp.htm)
- [Auto Dimension Scheme Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Auto_Dimension_Scheme_Example_VBNET.htm)
- [Auto Dimension Scheme Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Auto_Dimension_Scheme_Example_VB.htm)
