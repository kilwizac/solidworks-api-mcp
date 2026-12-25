---
type: method
interface: IModelDoc2
member: IGetNext
returns: ModelDoc2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IGetNext

Gets the next document opened in the current SOLIDWORKS Design session.

## Signature

```csharp
ModelDoc2 IGetNext()
```

## Return Value

Next model document opened in the current SOLIDWORKS Design session

## Remarks

To traverse all documents open in this SOLIDWORKS Design session, the first IModleDoc2 object that calls this method must have been returned from ISldWorks::IGetFirstDocument2.

NOTE: This method is available in datecode 1999/207 and later.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetNext`
