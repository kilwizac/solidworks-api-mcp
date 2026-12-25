---
type: property
interface: IDocumentSpecification
member: InteractiveComponentSelection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, selections]
readonly: false
---

# IDocumentSpecification.InteractiveComponentSelection

Gets whether to display the Selective Open dialog, which allows the interactive user to either select and open specific components or open all of the displayed components.

## Signature

```csharp
System.Boolean InteractiveComponentSelection {get; set;}
```

## Return Value

True to display the Selective Open dialog to the interactive user, false to not (default)

## Remarks

This property is not valid for opening 3DEXPERIENCE files using SOLIDWORKS Design connected to the 3DEXPERIENCE platform.

If this property is set to true, than any components added to the components list by IDocumentSpecification::ComponentList are ignored.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IDocumentSpecification.Selective`
