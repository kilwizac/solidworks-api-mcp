---
type: method
interface: IPartDoc
member: EnumRelatedSectionedBodies2
returns: EnumBodies2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, parts, ui]
---

# IPartDoc.EnumRelatedSectionedBodies2

Gets an enumeration of the related sectioned bodies in a part.

## Signature

```csharp
EnumBodies2 EnumRelatedSectionedBodies2(ModelView ViewIn)
```

## Parameters

- `ViewIn` (ModelView): Model view

## Return Value

Enumeration of the related sectioned bodies

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number

## See Also

- `IPartDoc.EnumRelatedBodies2`
- `IPartDoc.EnumBodies3`
- `IPartDoc.GetRelatedBodies`
- `IPartDoc.GetRelatedSectionedBodies`
- `IBody2`
