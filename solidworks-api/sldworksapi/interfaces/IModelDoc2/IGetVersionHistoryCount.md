---
type: method
interface: IModelDoc2
member: IGetVersionHistoryCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IGetVersionHistoryCount

Gets the size of the array required to hold data returend by IModleDoc2::IVersionHistory.

## Signature

```csharp
System.Int32 IGetVersionHistoryCount()
```

## Return Value

Size of array required for the version history

## Remarks

If the document has not yet been saved, then no version history information exists and this method returns 0.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Document Version History (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Document_Version_History_Example_CPlusPlus_COM.htm)

## See Also

- `IModelDoc2.VersionHistory`
- `ISldWorks.IVersionHistory`
- `ISldWorks.VersionHistory`
