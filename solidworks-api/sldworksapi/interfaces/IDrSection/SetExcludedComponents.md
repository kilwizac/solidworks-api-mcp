---
type: method
interface: IDrSection
member: SetExcludedComponents
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [drawings]
---

# IDrSection.SetExcludedComponents

Excludes the specified components from this section view.

## Signature

```csharp
System.Boolean SetExcludedComponents(System.Object VComponents)
```

## Parameters

- `VComponents` (System.Object): Array of components

## Return Value

True if the specified components are excluded, false if not

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IDrSection.EnumExcludedComponents2`
- `IDrSection.GetExcludedComponents`
- `IDrSection.ISetExcludedComponents`
