---
type: method
interface: IModelDoc2
member: IsEditingSelf
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IsEditingSelf

Gets whether this model is being edited in the context of another document.

## Signature

```csharp
System.Boolean IsEditingSelf()
```

## Return Value

True if the model document is the active edit target, false if the model document is not the active edit target of this SOLIDWORKS Design session

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IAssemblyDoc.EditPart2`
- `IAssemblyDoc.IGetEditTarget2`
- `IAssemblyDoc.GetEditTarget`
- `IAssemblyDoc.GetEditTargetComponent`
- `IAssemblyDoc.EditAssembly`
