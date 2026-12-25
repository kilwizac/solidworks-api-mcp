---
type: method
interface: IModelDocExtension
member: DeleteSearchData
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.DeleteSearchData

Deletes the specified SOLIDWORKS Search third-party keywords from the model document.

## Signature

```csharp
System.Boolean DeleteSearchData(System.String AppName)
```

## Parameters

- `AppName` (System.String): Application name whose keywords to delete

## Return Value

True if the keywords for AppName are deleted, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IModelDocExtension.AddOrUpdateSearchData`
- `IModelDocExtension.GetSearchData`
- `IModelDocExtension.GetSearchDataCount`
- `IModelDocExtension.IGetSearchData`
