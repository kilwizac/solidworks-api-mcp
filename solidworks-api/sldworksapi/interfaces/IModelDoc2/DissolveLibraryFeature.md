---
type: method
interface: IModelDoc2
member: DissolveLibraryFeature
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
---

# IModelDoc2.DissolveLibraryFeature

Dissolves the selected library features.

## Signature

```csharp
System.Boolean DissolveLibraryFeature()
```

## Return Value

True if the selected library features are dissolved, false if not

## Remarks

This method dissolves all library features that are selected when it executes. Only the selected library features are dissolved, anything else selected is ignored.

To create a library feature, use IModelDoc2::InsertLibraryFeature.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILibraryFeatureData`
