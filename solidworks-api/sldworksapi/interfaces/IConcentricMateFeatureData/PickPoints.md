---
type: property
interface: IConcentricMateFeatureData
member: PickPoints
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IConcentricMateFeatureData.PickPoints

Gets or sets the pick points for the entities to mate in this concentric mate.

## Signature

```csharp
System.Object PickPoints {get; set;}
```

## Return Value

Array of x, y, z-coordinates, one set for each mate entity

## Remarks

After you set the pick points for a given selection of IConcentricMateFeatureData::EntitiesToMate, you cannot modify the pick points. If you want to use new pick points, then you must create an entirely new concentric mate.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
