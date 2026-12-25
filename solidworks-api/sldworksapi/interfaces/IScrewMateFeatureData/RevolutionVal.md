---
type: property
interface: IScrewMateFeatureData
member: RevolutionVal
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IScrewMateFeatureData.RevolutionVal

Gets or sets either the number of revolutions one component makes for each unit length that the other component translates or the distance that one component translates for each revolution of the other component.

## Signature

```csharp
System.Double RevolutionVal {get; set;}
```

## Return Value

Revolution value (see Remarks)

## Remarks

If IScrewMateFeatureData::RevolutionType is set to swScrewMateDistanceOptions_e:
- swDistancePerRevolution, then specify this property with the distance that one component translates for each revolution of the other component.
- swRevolutionsPerUnitLength, then specify this property with the number of revolutions of one component for each unit length that the other component translates. Set swUserPreferencesIntegerValue_e.swUnitsLinear to a unit length as defined in swLengthUnit_e.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IScrewMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IScrewMateFeatureData.html)
