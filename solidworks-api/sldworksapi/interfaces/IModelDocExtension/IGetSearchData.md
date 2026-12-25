---
type: method
interface: IModelDocExtension
member: IGetSearchData
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.IGetSearchData

Gets the SOLIDWORKS Search, third-party, application keywords from the model document.

## Signature

```csharp
void IGetSearchData(System.String AppName, System.Int32 Count, ref System.String AppNames, ref System.String NodeNames, ref System.String NodeValues)
```

The help page gives `AppNames`, `NodeNames` and `NodeValues` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `AppName` (System.String): Third-party application name whose keywords to get
- `Count` (System.Int32): Number of third-party application keywords
- `AppNames` (System.String):

  - in-process, unmanaged C++: Pointer to an array of the third-party application names

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `NodeNames` (System.String):

  - in-process, unmanaged C++: Pointer to an array of the third-party application name's keywords

  - VBA, VB.NET, C#, and C++/CLI: Not supported
- `NodeValues` (System.String):

  - in-process, unmanaged C++: Pointer to an array of the third-party application name's keyword values

  - VBA, VB.NET, C#, and C++/CLI: Not supported

## Return Value

Number of third-party application name's keywords

## Remarks

Before calling this method, call IModelDocExtension::GetSearchDataCount to get the value of Count.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IModelDocExtension.AddOrUpdateSearchData`
- `IModelDocExtension.DeleteSearchData`
- `IModelDocExtension.GetSearchData`
