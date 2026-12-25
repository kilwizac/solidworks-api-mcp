---
type: method
interface: ISldWorks
member: IGetVersionHistoryCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1998Plus
categories: [core, documents, ui]
---

# ISldWorks.IGetVersionHistoryCount

Gets the size of the array required to hold data returned by ISldWorks::IVersionHistory.

## Signature

```csharp
System.Int32 IGetVersionHistoryCount(System.String FileName)
```

## Parameters

- `FileName` (System.String): Full pathname of the model for which to get the version history

## Return Value

Size of array required for ISldWorks::IVersionHistory

## Remarks

If the file is not found or an error occurs, then this method returns 0.

To get the version history of a document that is currently open, use IModelDoc2::VersionHistory or IModelDoc2::IVersionHistory.

## Availability

SOLIDWORKS 98Plus, datecode 1998319

## See Also

- `ISldWorks.VersionHistory`
