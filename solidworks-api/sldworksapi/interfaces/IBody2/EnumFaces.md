---
type: method
interface: IBody2
member: EnumFaces
returns: EnumFaces2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.EnumFaces

Returns an enumerated list of the faces in a body.

## Signature

```csharp
EnumFaces2 EnumFaces()
```

## Return Value

Enumerated list of faces (see Remarks)

## Remarks

OLE automation applications should use IBody2::GetFirstFace and IFace2::GetNextFace.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Enumerate Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Enumerate_Bodies_Example_CPlusPlus_COM.htm)
