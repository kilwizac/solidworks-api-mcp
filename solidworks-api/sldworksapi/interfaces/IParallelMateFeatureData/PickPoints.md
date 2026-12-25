---
type: property
interface: IParallelMateFeatureData
member: PickPoints
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
readonly: false
---

# IParallelMateFeatureData.PickPoints

Gets or sets the pick points for the entities to mate in this parallel mate.

## Signature

```csharp
System.Object PickPoints {get; set;}
```

## Return Value

Array of x, y, z-coordinates, one set for each mate entity

## Remarks

After you set the pick points for a given selection of IParallelMateFeatureData::EntitiesToMate, you cannot modify the pick points. If you want to use new pick points, then you must create an entirely new parallel mate.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
