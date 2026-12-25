---
type: method
interface: IModelDocExtension
member: GetSearchData
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.GetSearchData

Gets the SOLIDWORKS Search, third-party, application keywords from the model document.

## Signature

```csharp
System.Int32 GetSearchData(System.String AppName, ref System.Object AppNames, ref System.Object NodeNames, ref System.Object NodeValues)
```

The help page gives `AppNames`, `NodeNames` and `NodeValues` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `AppName` (System.String): Third-party application name whose keywords to get
- `AppNames` (System.Object): Array of strings of the third-party application name
- `NodeNames` (System.Object): Array of strings of the third-party application name's keywords
- `NodeValues` (System.Object): Array of strings of the third-party application name's keyword values

## Return Value

Number of third-party application name's keywords

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get SOLIDWORKS Search Third-party Keywords (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_SOLIDWORKS_Search_Third-party_Keywords_Example_VB.htm)

## See Also

- `IModelDocExtension.IGetSearchData`
- `IModelDocExtension.AddOrUpdateSearchData`
- `IModelDocExtension.DeleteSearchData`
- `IModelDocExtension.GetSearchDataCount`
