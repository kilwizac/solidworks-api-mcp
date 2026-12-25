---
type: method
interface: IFace2
member: Highlight
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.Highlight

Adds highlighting to or removes highlighting from a face.

## Signature

```csharp
void Highlight(System.Boolean State)
```

## Parameters

- `State` (System.Boolean): True adds highlighting, false removes highlighting

## Remarks

Highlighting remains in effect until the model is rebuilt or redrawn.

This method is not supported for faces obtained from reference surface bodies.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Roll Back Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Roll_Back_Model_Example_CSharp.htm)
- [Roll Back Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Roll_Back_Model_Example_VBNET.htm)
- [Roll Back Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Roll_Back_Model_Example_VB.htm)

## See Also

- `IFace2.IHighlight`
- `IEdge.Highlight`
