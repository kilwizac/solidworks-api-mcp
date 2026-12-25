---
type: property
interface: IMate2
member: LockMagneticMate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
readonly: false
---

# IMate2.LockMagneticMate

Gets or sets whether to lock this magnetic mate.

## Signature

```csharp
System.Boolean LockMagneticMate {get; set;}
```

## Return Value

True to lock, false to not

## Remarks

This property is valid only if IMate2::Type is set to swMateType_e.swMateMAGNETIC.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
