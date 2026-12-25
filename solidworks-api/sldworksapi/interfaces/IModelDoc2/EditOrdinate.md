---
type: method
interface: IModelDoc2
member: EditOrdinate
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.EditOrdinate

Puts the currently selected ordinate dimension into edit mode so you could add more ordinate dimensions to this group.

## Signature

```csharp
void EditOrdinate()
```

## Remarks

You must pre-select the existing ordinate dimension and the entities to which to dimension. The position of the text and type of ordinate is determined by the existing ordinate dimension.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.AlignOrdinate`
- `IModelDoc2.ReattachOrdinate`
- `IModelDocExtension.AddOrdinateDimension`
