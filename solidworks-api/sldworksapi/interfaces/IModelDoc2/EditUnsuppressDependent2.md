---
type: method
interface: IModelDoc2
member: EditUnsuppressDependent2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.EditUnsuppressDependent2

Unsuppresses the selected feature or component and their dependents.

## Signature

```csharp
System.Boolean EditUnsuppressDependent2()
```

## Return Value

True if the selected feature or component and their dependents are unsuppressed, false if not

## Remarks

This method is identical to the obsoleted IModelDoc2::EditUnsuppressDependent method. The version number was incremented to allow Visual Basic applications to take advantage of information not available in the obsoleted IPartDoc::EditUnsuppressDependent method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.EditSuppress2`
- `IModelDoc2.EditUnsuppress2`
