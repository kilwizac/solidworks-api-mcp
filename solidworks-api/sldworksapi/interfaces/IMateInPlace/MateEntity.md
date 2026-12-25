---
type: property
interface: IMateInPlace
member: MateEntity
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
readonly: true
---

# IMateInPlace.MateEntity

Gets the name of the mated entity associated with the specified index for this Inplace mate.

## Signature

```csharp
System.Object MateEntity(System.Int32 NIndex) {get;}
```

## Parameters

- `NIndex` (System.Int32): 0-based index associated with this entity

## Return Value

Face or reference plane

## Remarks

To get the type of entity returned by this method, call IMateInPlace::MateEntityType.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0
