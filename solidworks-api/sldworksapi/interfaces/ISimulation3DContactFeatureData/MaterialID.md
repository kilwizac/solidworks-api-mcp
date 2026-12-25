---
type: property
interface: ISimulation3DContactFeatureData
member: MaterialID
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
readonly: false
---

# ISimulation3DContactFeatureData.MaterialID

Gets or sets the type of material the specified component in this 3D Contact feature.

## Signature

```csharp
System.Int32 MaterialID(System.Int32 WhichOne) {get; set;}
```

## Parameters

- `WhichOne` (System.Int32): 0-based index of the contact component

## Return Value

Material as defined by swCosmosWorksMat

## Remarks

Available only when ISimulation3DContactFeatureData::SpecifyMaterial is true.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

See the ISimulation3DContactFeatureData examples.
