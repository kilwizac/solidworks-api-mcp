---
type: property
interface: IMateReference
member: ReferenceAlignment
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies]
readonly: true
---

# IMateReference.ReferenceAlignment

Gets the mate reference alignment for the specified mate reference entity in the selected mate reference.

## Signature

```csharp
System.Int32 ReferenceAlignment(System.Int32 Index) {get;}
```

## Parameters

- `Index` (System.Int32): Mate reference entity as defined by swMateReferenceIndex_e

## Return Value

Type of alignment as defined by swMateReferenceAlignment_e

## Remarks

Before calling this property, call IMateReference::ReferenceEntityCount to determine the number of mate reference entities for the mate reference.

This method returns -1 if there is no reference entity. See IMateReference::ReferenceEntity for details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get Mate Reference Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Reference_Properties_Example_VB.htm)
- [Get Mate Reference Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Reference_Properties_Example_VBNET.htm)
- [Get Mate Reference Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Reference_Properties_Example_CSharp.htm)
