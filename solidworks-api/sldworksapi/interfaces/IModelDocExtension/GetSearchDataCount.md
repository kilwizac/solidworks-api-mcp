---
type: method
interface: IModelDocExtension
member: GetSearchDataCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.GetSearchDataCount

Gets the number of SOLIDWORKS Search keywords for the specified third-party application previously added to this model document.

## Signature

```csharp
System.Int32 GetSearchDataCount(System.String AppName)
```

## Parameters

- `AppName` (System.String): Third-party application name

## Return Value

Number of keywords for AppName previously added to this model document

## Remarks

Call this method before calling IModelDocExtension::IGetSearchData to determine the size of the arrays for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IModelDocExtension.AddOrUpdateSearchData`
- `IModelDocExtension.DeleteSearchData`
- `IModelDocExtension.GetSearchData`
