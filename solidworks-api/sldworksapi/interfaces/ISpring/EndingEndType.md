---
type: property
interface: ISpring
member: EndingEndType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP1
categories: [documents]
readonly: false
---

# ISpring.EndingEndType

Gets or sets the ending end type for either an extension spring or a torsion spring.

## Signature

```csharp
System.Int32 EndingEndType {get; set;}
```

## Return Value

Ending end type as defined in swSpringExtensionEndType_e for an extension spring or swSpringTorsionEndType_e for a torsion spring

## Availability

SOLIDWORKS 2005 SP1, Revision Number 13.1

## See Also

- `ISpring.StartingEndType`
- `ISpring.StartingEndLength`
- `ISpring.EndingEndLength`
