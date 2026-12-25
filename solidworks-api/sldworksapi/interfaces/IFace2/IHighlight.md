---
type: method
interface: IFace2
member: IHighlight
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.IHighlight

Adds highlighting to or removes highlighting from a face.

## Signature

```csharp
void IHighlight(System.Boolean State)
```

## Parameters

- `State` (System.Boolean): True adds highlighting, false removes highlighting

## Remarks

Highlighting remains in effect until the model is rebuilt or redrawn.

This method is not supported for faces obtained from reference surface bodies.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.Highlight`
- `IEdge.Highlight`
