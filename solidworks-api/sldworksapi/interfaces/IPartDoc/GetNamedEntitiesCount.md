---
type: method
interface: IPartDoc
member: GetNamedEntitiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, parts, ui]
---

# IPartDoc.GetNamedEntitiesCount

Gets the number of named entities (face, edge, vertex, and so on) in this part.

## Signature

```csharp
System.Int32 GetNamedEntitiesCount()
```

## Return Value

Number of named entities

## Remarks

Call this method before calling IPartDoc::IGetNamedEntities to determine the size of that method's array.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Named Entities (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Named_Entities_Example_CPlusPlus_COM.htm)
- [Get Named Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Named_Entities_Example_VB.htm)

## See Also

- `IPartDoc.DeleteEntityName`
- `IPartDoc.GetEntityByName`
- `IPartDoc.GetEntityName`
- `IPartDoc.GetNamedEntities`
- `IPartDoc.IGetEntityByName`
- `IPartDoc.IGetEntityName`
- `IPartDoc.SetEntityName`
- `IPartDoc.IDeleteEntityName`
