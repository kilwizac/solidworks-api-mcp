---
type: property
interface: IBalloonStack
member: Stack
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [dimensions]
readonly: true
---

# IBalloonStack.Stack

Gets the stacked notes in this balloon stack, excluding the master balloon.

## Signature

```csharp
System.Object Stack {get;}
```

## Return Value

Array notes in the balloon stack

## Remarks

This method does not return the master balloon in the stack, only the other stacked notes. Use IBalloonStack::Master to get the master balloon of the stack.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IBalloonStack.IGetStack`
