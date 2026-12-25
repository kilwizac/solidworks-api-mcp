---
type: method
interface: IFace2
member: IGetNextFace
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.IGetNextFace

Gets the next face in a body.

## Signature

```csharp
Face2 IGetNextFace()
```

## Return Value

Pointer to the next face in a body

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Traverse Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Bodies_Example_CPlusPlusCLI.htm)

## See Also

- `IFace2.GetNextFace`
- `IBody2.GetFirstFace`
- `IBody2.GetFirstSelectedFace`
- `IBody2.IGetFirstFace`
- `IBody2.IGetFirstSelectedFace`
