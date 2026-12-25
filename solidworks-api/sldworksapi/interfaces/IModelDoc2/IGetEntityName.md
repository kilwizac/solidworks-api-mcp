---
type: method
interface: IModelDoc2
member: IGetEntityName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IGetEntityName

Gets the name of the specified face, edge, or vertex.

## Signature

```csharp
System.String IGetEntityName(Entity Entity)
```

## Parameters

- `Entity` (Entity): Entity

## Return Value

Name of the entity

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Entity Name (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Entity_Name_Example_CPlusPlus_COM.htm)
- [Get Named Entities (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Named_Entities_Example_CPlusPlus_COM.htm)

## See Also

- `IModelDoc2.GetEntityName`
