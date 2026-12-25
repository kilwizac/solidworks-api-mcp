---
type: method
interface: IModelDoc2
member: ReattachOrdinate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.ReattachOrdinate

Reattaches an ordinate dimension to a different entity.

## Signature

```csharp
System.Boolean ReattachOrdinate()
```

## Return Value

True if the re-attachment is successful, false if not

## Remarks

To use this method, you must first select the dimension to reattach and then call to IModelDocExtension::SelectByID2 must be made that selects the new entity to which this dimension will be attached.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDocExtension.AddOrdinateDimension`
- `IModelDoc2.EditOrdinate`
- `IModelDoc2.AlignOrdinate`
