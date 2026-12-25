---
type: method
interface: IModelDoc2
member: GetUpdateStamp
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetUpdateStamp

Gets the current update stamp for this document.

## Signature

```csharp
System.Int32 GetUpdateStamp()
```

## Return Value

Current update stamp value for this document

## Remarks

The update stamp is an integer form of a time stamp. The update stamp is incremented for model state changes (i.e., suppress or unsuppress, configuration changes, feature changes, etc.) and for geometric changes (i.e., anything that requires a rebuild). This time stamp is not incremented for operations such as color changes, feature or configuration name changes, etc.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFeature.GetUpdateStamp`
