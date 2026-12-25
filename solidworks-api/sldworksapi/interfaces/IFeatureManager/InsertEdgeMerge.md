---
type: method
interface: IFeatureManager
member: InsertEdgeMerge
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IFeatureManager.InsertEdgeMerge

Merges multiple edges into a single edge using the selected faces when importing data.

## Signature

```csharp
Feature InsertEdgeMerge(System.Double Angular_tolerance, System.Double Edge_length_tolerance)
```

## Parameters

- `Angular_tolerance` (System.Double): Angular tolerance
- `Edge_length_tolerance` (System.Double): Edge length tolerance

## Return Value

Pointer to the IFeature object

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0
