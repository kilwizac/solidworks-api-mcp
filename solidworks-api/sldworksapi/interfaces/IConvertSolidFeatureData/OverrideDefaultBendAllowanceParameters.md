---
type: property
interface: IConvertSolidFeatureData
member: OverrideDefaultBendAllowanceParameters
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2025 SP3
categories: [features]
readonly: false
---

# IConvertSolidFeatureData.OverrideDefaultBendAllowanceParameters

Sets whether to override the default custom bend allowance.

## Signature

```csharp
System.Boolean OverrideDefaultBendAllowanceParameters {get; set;}
```

## Return Value

True to override, false to not

## Remarks

Set this property to true when you want to override the bend allowance that is inherited by default from a parent sheet metal feature. Then Initialize IConvertSolidFeatureData with new ICustomBendAllowance values for the subsequent sheet metal features.

## Availability

SOLIDWORKS 2025 SP03, Revision Number 33.3
