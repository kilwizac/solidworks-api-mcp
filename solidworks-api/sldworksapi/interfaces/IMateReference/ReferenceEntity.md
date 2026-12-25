---
type: property
interface: IMateReference
member: ReferenceEntity
returns: Entity
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [assemblies]
readonly: true
---

# IMateReference.ReferenceEntity

Obsolete. Superseded by IMateReference::ReferenceEntity2.

## Signature

```csharp
Entity ReferenceEntity(System.Int32 Index) {get;}
```

## Parameters

- `Index` (System.Int32): Mate reference entity as define by swMateReferenceIndex_e

## Return Value

Entity

## Remarks

Before calling this property, call IMateReference::ReferenceEntityCount to determine the number of mate reference entities for the mate reference.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get Mate Reference Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Reference_Properties_Example_VB.htm)
