---
type: property
interface: IScrewMateFeatureData
member: RevolutionType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IScrewMateFeatureData.RevolutionType

Gets or sets the type of revolution to specify for this screw mate.

## Signature

```csharp
System.Int32 RevolutionType {get; set;}
```

## Return Value

Type of revolution as defined in swScrewMateDistanceOptions_e

## Remarks

If you set this property to swScrewMateDistanceOptions_e:
- swDistancePerRevolution, then specify IScrewMateFeatureData::RevolutionVal with the distance that one component translates for each revolution of the other component.
- swRevolutionsPerUnitLength, then specify IScrewMateFeatureData::RevolutionVal with the number of revolutions of one component for each unit length that the other component translates.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IScrewMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IScrewMateFeatureData.html)
