---
type: property
interface: IMateReference
member: ReferenceEntityCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies]
readonly: true
---

# IMateReference.ReferenceEntityCount

Gets the number of mate reference entities for the selected mate reference.

## Signature

```csharp
System.Int32 ReferenceEntityCount {get;}
```

## Return Value

Number of mate reference entities

## Remarks

This method returns a value 3 (primary, secondary, and tertiary).

Call this property before calling IMateReference::ReferenceAlignment, IMateReference::ReferenceEntity, or IMateReference::ReferenceType.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get Mate Reference Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Reference_Properties_Example_VB.htm)
- [Get Mate Reference Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Reference_Properties_Example_VBNET.htm)
- [Get Mate Reference Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Reference_Properties_Example_CSharp.htm)
