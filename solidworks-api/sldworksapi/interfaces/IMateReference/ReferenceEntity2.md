---
type: property
interface: IMateReference
member: ReferenceEntity2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [assemblies]
readonly: true
---

# IMateReference.ReferenceEntity2

Gets the specified mate entity in this mate reference.

## Signature

```csharp
System.Object ReferenceEntity2(System.Int32 Index) {get;}
```

## Parameters

- `Index` (System.Int32): Mate reference entity as defined in swMateReferenceIndex_e

## Return Value

IEntity or ISketchPoint (see Remarks)

## Remarks

Before calling this property, call IMateReference::ReferenceEntityCount to determine the range of values for Index.

After calling this property, call IMateReference::ReferenceEntityType to determine which type this property returns and then cast the returned object into the appropriate type.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Get Mate Reference Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Reference_Properties_Example_VB.htm)
- [Get Mate Reference Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Reference_Properties_Example_VBNET.htm)
- [Get Mate Reference Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Reference_Properties_Example_CSharp.htm)
