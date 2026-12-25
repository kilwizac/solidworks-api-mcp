---
type: property
interface: IMateReference
member: ReferenceEntityType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [assemblies]
readonly: true
---

# IMateReference.ReferenceEntityType

Gets the exact entity type returned by IMateReference::ReferenceEntity2.

## Signature

```csharp
System.Int32 ReferenceEntityType(System.Int32 Index) {get;}
```

## Parameters

- `Index` (System.Int32): Mate reference entity as defined in swMateReferenceIndex_e

## Return Value

Value as defined in swSelectType_e

## Remarks

Call this property to determine the type returned by IMateReference::ReferenceEntity2. Then cast the object returned by IMateReference::ReferenceEntity2 into the appropriate type.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get Mate Reference Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Reference_Properties_Example_VB.htm)
- [Get Mate Reference Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Reference_Properties_Example_VBNET.htm)
- [Get Mate Reference Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Reference_Properties_Example_CSharp.htm)
