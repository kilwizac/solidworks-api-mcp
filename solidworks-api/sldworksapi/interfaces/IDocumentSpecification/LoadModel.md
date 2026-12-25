---
type: property
interface: IDocumentSpecification
member: LoadModel
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents]
readonly: false
---

# IDocumentSpecification.LoadModel

Gets or sets whether to load the model if the document is a detached drawing.

## Signature

```csharp
System.Boolean LoadModel {get; set;}
```

## Return Value

True to load the model, false to not

## Remarks

To avoid a warning when opening shaded modes in views, set this property to TRUE so that the view is automatically loaded in shaded.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
