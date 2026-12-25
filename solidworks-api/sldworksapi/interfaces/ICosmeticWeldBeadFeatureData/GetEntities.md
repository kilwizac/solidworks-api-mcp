---
type: method
interface: ICosmeticWeldBeadFeatureData
member: GetEntities
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2013 SP0
categories: [features]
---

# ICosmeticWeldBeadFeatureData.GetEntities

Obsolete. Superseded by ICosmeticWeldBeadFeatureData::GetEntitiesWeldFrom and ICosmeticWeldBeadFeatureData::GetEntitiesWeldTo.

## Signature

```csharp
System.Object GetEntities(out System.Int32 EntType)
```

## Parameters

- `EntType` (System.Int32): Entity type as defined in swSelectType_e

## Return Value

Array of faces and edges

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## See Also

- `ICosmeticWeldBeadFeatureData.SetEntities`
